package com.senxinyan.repository;

import com.senxinyan.entity.StudyMaterial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudyMaterialRepository extends JpaRepository<StudyMaterial, Long> {
    // 根据科目查找学习资料
    List<StudyMaterial> findBySubject(String subject);
    
    // 根据文件类型查找学习资料
    List<StudyMaterial> findByFileType(String fileType);
    
    // 根据科目和文件类型查找学习资料
    List<StudyMaterial> findBySubjectAndFileType(String subject, String fileType);
    
    // 查找热门资料
    List<StudyMaterial> findTop10By();
}