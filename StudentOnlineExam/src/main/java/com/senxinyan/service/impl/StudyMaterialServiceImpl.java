package com.senxinyan.service.impl;

import com.senxinyan.entity.StudyMaterial;
import com.senxinyan.repository.StudyMaterialRepository;
import com.senxinyan.service.StudyMaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class StudyMaterialServiceImpl implements StudyMaterialService {

    @Autowired
    private StudyMaterialRepository studyMaterialRepository;

    // 文件上传目录（实际应用中应该从配置文件读取）
    private static final String UPLOAD_DIR = "uploads/study-materials/";

    @Override
    public StudyMaterial uploadMaterial(String title, String description, String subject, MultipartFile file) throws IOException {
        // 创建上传目录
        File directory = new File(UPLOAD_DIR);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        // 生成唯一文件名
        String originalFilename = file.getOriginalFilename();
        String fileExtension = originalFilename != null && originalFilename.contains(".") 
                ? originalFilename.substring(originalFilename.lastIndexOf('.')) 
                : "";
        String uniqueFilename = UUID.randomUUID().toString() + fileExtension;
        String filePath = UPLOAD_DIR + uniqueFilename;

        // 保存文件
        Path path = Paths.get(filePath);
        Files.write(path, file.getBytes());

        // 创建学习资料实体
        StudyMaterial material = new StudyMaterial();
        material.setTitle(title);
        material.setDescription(description);
        material.setSubject(subject);
        material.setFilePath(filePath);
        material.setFileName(originalFilename);
        material.setFileSize(file.getSize());
        material.setFileType(file.getContentType());
        material.setDownloadCount(0);
        material.setCreatedAt(new Date());

        return studyMaterialRepository.save(material);
    }

    @Override
    public StudyMaterial updateMaterial(StudyMaterial material) {
        return studyMaterialRepository.save(material);
    }

    @Override
    public void deleteMaterial(Long id) {
        Optional<StudyMaterial> materialOptional = studyMaterialRepository.findById(id);
        if (materialOptional.isPresent()) {
            StudyMaterial material = materialOptional.get();
            // 删除物理文件
            try {
                Files.deleteIfExists(Paths.get(material.getFilePath()));
            } catch (IOException e) {
                // 文件删除失败，但不阻止数据库删除操作
                e.printStackTrace();
            }
            // 删除数据库记录
            studyMaterialRepository.deleteById(id);
        }
    }

    @Override
    public Optional<StudyMaterial> findById(Long id) {
        return studyMaterialRepository.findById(id);
    }

    @Override
    public List<StudyMaterial> findAll() {
        return studyMaterialRepository.findAll();
    }

    @Override
    public List<StudyMaterial> findBySubject(String subject) {
        return studyMaterialRepository.findBySubject(subject);
    }

    @Override
    public List<StudyMaterial> findByFileType(String fileType) {
        return studyMaterialRepository.findByFileType(fileType);
    }

    @Override
    public List<StudyMaterial> findBySubjectAndFileType(String subject, String fileType) {
        return studyMaterialRepository.findBySubjectAndFileType(subject, fileType);
    }

    @Override
    public List<StudyMaterial> findTopDownloadedMaterials() {
        return studyMaterialRepository.findTop10By();
    }

    @Override
    public void incrementDownloadCount(Long id) {
        Optional<StudyMaterial> materialOptional = studyMaterialRepository.findById(id);
        if (materialOptional.isPresent()) {
            StudyMaterial material = materialOptional.get();
            material.setDownloadCount(material.getDownloadCount() + 1);
            studyMaterialRepository.save(material);
        }
    }

    @Override
    public List<StudyMaterial> searchMaterials(String keyword) {
        // 实际实现中应该使用全文搜索，这里简化处理
        List<StudyMaterial> allMaterials = studyMaterialRepository.findAll();
        return allMaterials.stream()
                .filter(material -> material.getTitle().contains(keyword) ||
                        material.getDescription().contains(keyword) ||
                        material.getSubject().contains(keyword))
                .toList();
    }
}