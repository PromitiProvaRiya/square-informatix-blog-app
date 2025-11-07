package com.company.blog.blog_backend.post;

import jakarta.validation.constraints.NotBlank;

public class PostDtos {

    public record CreateRequest(
            @NotBlank String title,
            @NotBlank String content
    ) {}

    public record Response(
            Long id,
            String title,
            String content,
            String imageUrl,
            String status
    ) {
        public static Response of(Post p) {
            return new Response(
                    p.getId(),
                    p.getTitle(),
                    p.getContent(),
                    p.getImageUrl(),
                    p.getStatus().name()
            );
        }
    }
}
