package com.senxinyan.controller;

import com.senxinyan.entity.StudyMaterial;
import com.senxinyan.service.StudyMaterialService;
import com.senxinyan.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/materials")
public class StudyMaterialController {

    @Autowired
    private StudyMaterialService studyMaterialService;

    @GetMapping
    public ApiResponse<?> getAllMaterials() {
        List<StudyMaterial> materials = studyMaterialService.findAll();
        return ApiResponse.success("获取学习资料列表成功", materials);
    }

    @GetMapping("/{id}")
    public ApiResponse<?> getMaterialById(@PathVariable Long id) {
        Optional<StudyMaterial> materialOptional = studyMaterialService.findById(id);
        if (materialOptional.isPresent()) {
            return ApiResponse.success("获取学习资料成功", materialOptional.get());
        } else {
            return ApiResponse.error("学习资料不存在");
        }
    }

    @GetMapping("/subject/{subject}")
    public ApiResponse<?> getMaterialsBySubject(@PathVariable String subject) {
        List<StudyMaterial> materials = studyMaterialService.findBySubject(subject);
        return ApiResponse.success("获取科目学习资料成功", materials);
    }

    @GetMapping("/file-type/{fileType}")
    public ApiResponse<?> getMaterialsByFileType(@PathVariable String fileType) {
        List<StudyMaterial> materials = studyMaterialService.findByFileType(fileType);
        return ApiResponse.success("获取文件类型学习资料成功", materials);
    }

    @GetMapping("/subject/{subject}/file-type/{fileType}")
    public ApiResponse<?> getMaterialsBySubjectAndFileType(@PathVariable String subject, @PathVariable String fileType) {
        List<StudyMaterial> materials = studyMaterialService.findBySubjectAndFileType(subject, fileType);
        return ApiResponse.success("获取科目和文件类型学习资料成功", materials);
    }

    @GetMapping("/popular")
    public ApiResponse<?> getPopularMaterials() {
        List<StudyMaterial> materials = studyMaterialService.findTopDownloadedMaterials();
        return ApiResponse.success("获取热门学习资料成功", materials);
    }

    @GetMapping("/search")
    public ApiResponse<?> searchMaterials(@RequestParam String keyword) {
        List<StudyMaterial> materials = studyMaterialService.searchMaterials(keyword);
        return ApiResponse.success("搜索学习资料成功", materials);
    }

    @PostMapping("/upload")
    public ApiResponse<?> uploadMaterial(@RequestParam String title,
                                        @RequestParam String description,
                                        @RequestParam String subject,
                                        @RequestParam MultipartFile file) {
        try {
            StudyMaterial material = studyMaterialService.uploadMaterial(title, description, subject, file);
            return ApiResponse.success("上传学习资料成功", material);
        } catch (IOException e) {
            return ApiResponse.error("上传学习资料失败: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ApiResponse<?> updateMaterial(@PathVariable Long id, @RequestBody StudyMaterial material) {
        if (!id.equals(material.getId())) {
            return ApiResponse.error("路径ID与请求体ID不一致");
        }
        try {
            StudyMaterial updatedMaterial = studyMaterialService.updateMaterial(material);
            return ApiResponse.success("更新学习资料成功", updatedMaterial);
        } catch (Exception e) {
            return ApiResponse.error("更新学习资料失败: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ApiResponse<?> deleteMaterial(@PathVariable Long id) {
        try {
            studyMaterialService.deleteMaterial(id);
            return ApiResponse.success("删除学习资料成功");
        } catch (Exception e) {
            return ApiResponse.error("删除学习资料失败: " + e.getMessage());
        }
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<?> downloadMaterial(@PathVariable Long id) {
        Optional<StudyMaterial> materialOptional = studyMaterialService.findById(id);
        if (materialOptional.isPresent()) {
            StudyMaterial material = materialOptional.get();
            try {
                // 增加下载次数
                studyMaterialService.incrementDownloadCount(id);

                // 读取文件内容
                Path filePath = Paths.get(material.getFilePath());
                byte[] data = Files.readAllBytes(filePath);
                ByteArrayResource resource = new ByteArrayResource(data);

                // 设置响应头
                HttpHeaders headers = new HttpHeaders();
                headers.add(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + material.getFileName());
                headers.add(HttpHeaders.CONTENT_TYPE, material.getFileType() != null ? material.getFileType() : MediaType.APPLICATION_OCTET_STREAM_VALUE);
                headers.add(HttpHeaders.CONTENT_LENGTH, String.valueOf(material.getFileSize()));

                return ResponseEntity.ok()
                        .headers(headers)
                        .body(resource);
            } catch (IOException e) {
                return ResponseEntity.status(500).body(ApiResponse.error("文件下载失败: " + e.getMessage()));
            }
        } else {
            return ResponseEntity.status(404).body(ApiResponse.error("学习资料不存在"));
        }
    }
}