package com.senxinyan.repository;

import com.senxinyan.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // 根据用户名查找用户
    Optional<User> findByUsername(String username);
    
    // 根据邮箱查找用户
    Optional<User> findByEmail(String email);
    
    // 根据学号查找用户
    Optional<User> findByStudentId(String studentId);
    
    // 检查用户名是否存在
    boolean existsByUsername(String username);
    
    // 检查邮箱是否存在
    boolean existsByEmail(String email);
    
    // 检查学号是否存在
    boolean existsByStudentId(String studentId);
    
    // 检查工号是否存在
    boolean existsByTeacherId(String teacherId);
    
    // 根据角色查找用户
    Page<User> findByRole(User.Role role, Pageable pageable);
    
    // 根据角色和关键词查找用户（用户名、邮箱、学号/工号包含关键词）
    Page<User> findByRoleAndUsernameContainingOrRoleAndEmailContainingOrRoleAndStudentIdContainingOrRoleAndTeacherIdContaining(
            User.Role role1, String username,
            User.Role role2, String email,
            User.Role role3, String studentId,
            User.Role role4, String teacherId,
            Pageable pageable);
    
    // 删除用户
    void deleteById(Long id);
}