package com.senxinyan.service;

import com.senxinyan.entity.StudyMaterial;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;
import java.util.Optional;

public interface StudyMaterialService {
    // 上传学习资料
    StudyMaterial uploadMaterial(String title, String description, String subject, MultipartFile file) throws IOException;
    
    // 更新学习资料
    StudyMaterial updateMaterial(StudyMaterial material);
    
    // 删除学习资料
    void deleteMaterial(Long id);
    
    // 根据ID查找学习资料
    Optional<StudyMaterial> findById(Long id);
    
    // 获取所有学习资料
    List<StudyMaterial> findAll();
    
    // 根据科目查找学习资料
    List<StudyMaterial> findBySubject(String subject);
    
    // 根据文件类型查找学习资料
    List<StudyMaterial> findByFileType(String fileType);
    
    // 根据科目和文件类型查找学习资料
    List<StudyMaterial> findBySubjectAndFileType(String subject, String fileType);
    
    // 获取热门资料（下载次数最多的前10个）
    List<StudyMaterial> findTopDownloadedMaterials();
    
    // 增加下载次数
    void incrementDownloadCount(Long id);
    
    // 搜索学习资料
    List<StudyMaterial> searchMaterials(String keyword);
}