package com.company.blog.blog_backend.post;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PostService {

    private final PostRepository repo;

    public PostService(PostRepository repo) {
        this.repo = repo;
    }

    public List<Post> listApproved() {
        return repo.findAllByStatusOrderByCreatedAtDesc(Post.Status.APPROVED);
    }

    public List<Post> listPending() {
        return repo.findAllByStatusOrderByCreatedAtDesc(Post.Status.PENDING);
    }

    public Post create(PostDtos.CreateRequest req, MultipartFile image) {
        Post p = new Post();
        p.setTitle(req.title());
        p.setContent(req.content());
        // image handling if you use it:
        // if (image != null && !image.isEmpty()) { p.setImageUrl(savedPath); }
        p.setStatus(Post.Status.PENDING);
        p.setCreatedAt(LocalDateTime.now());
        p.setUpdatedAt(LocalDateTime.now());
        return repo.save(p);
    }

    public Optional<Post> approve(Long id) {
        return repo.findById(id).map(p -> {
            p.setStatus(Post.Status.APPROVED);
            p.setUpdatedAt(LocalDateTime.now());
            return repo.save(p);
        });
    }

    public Optional<Post> reject(Long id) {
        return repo.findById(id).map(p -> {
            p.setStatus(Post.Status.REJECTED);
            p.setUpdatedAt(LocalDateTime.now());
            return repo.save(p);
        });
    }

    // optional hard delete
    public boolean delete(Long id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }

}
