package com.company.blog.blog_backend.post;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

import static com.company.blog.blog_backend.post.PostDtos.*; // CreateRequest, Response

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService service;

    @Value("${app.admin.key}")
    private String adminKey;

    public PostController(PostService service) {
        this.service = service;
    }

    // --- Public: list APPROVED posts
    @GetMapping
    public List<Response> listApproved() {
        return service.listApproved().stream().map(Response::of).toList();
    }

    // --- Create (multipart): JSON part "post" + optional file part "image"
    //     Use when the client sends a JSON blob and a file together.
    @PostMapping(consumes = "multipart/form-data")
    public Response create(
            @RequestPart("post") @Valid CreateRequest req,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) {
        return Response.of(service.create(req, image));
    }

    // --- Create (form fields): title/content text + optional image file
    //     Easier to test in Postman: Body -> form-data with rows: title, content, image(file)
    @PostMapping(path = "/form", consumes = "multipart/form-data")
    public Response createForm(
            @RequestParam("title") String title,
            @RequestParam("content") String content,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) {
        var req = new CreateRequest(title, content);
        return Response.of(service.create(req, image));
    }

    // --- Create (pure JSON): no image (useful for simple clients)
    @PostMapping(path = "/json", consumes = "application/json")
    public Response createJson(@RequestBody @Valid CreateRequest req) {
        return Response.of(service.create(req, null));
    }

    // --- Admin: list PENDING posts
    @GetMapping("/pending")
    public ResponseEntity<List<Response>> listPending(@RequestHeader("X-ADMIN-KEY") String key) {
        if (!adminKey.equals(key)) return ResponseEntity.status(403).build();
        return ResponseEntity.ok(service.listPending().stream().map(Response::of).toList());
    }

    // --- Admin: approve
    @PatchMapping("/{id}/approve")
    public ResponseEntity<Response> approve(@PathVariable Long id, @RequestHeader("X-ADMIN-KEY") String key) {
        if (!adminKey.equals(key)) return ResponseEntity.status(403).build();
        return service.approve(id)
                .map(p -> ResponseEntity.ok(Response.of(p)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // --- Admin: reject
    @PatchMapping("/{id}/reject")
    public ResponseEntity<Response> reject(@PathVariable Long id, @RequestHeader("X-ADMIN-KEY") String key) {
        if (!adminKey.equals(key)) return ResponseEntity.status(403).build();
        return service.reject(id)
                .map(p -> ResponseEntity.ok(Response.of(p)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id,
                                       @RequestHeader("X-ADMIN-KEY") String key) {
        if (!adminKey.equals(key)) return ResponseEntity.status(403).build();
        boolean ok = service.delete(id);
        return ok ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

}
