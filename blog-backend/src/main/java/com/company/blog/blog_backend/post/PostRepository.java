package com.company.blog.blog_backend.post;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {

    // field names must match Post: status and createdAt
    List<Post> findAllByStatusOrderByCreatedAtDesc(Post.Status status);
    // (optional alternate name) List<Post> findByStatusOrderByCreatedAtDesc(Post.Status status);
}
