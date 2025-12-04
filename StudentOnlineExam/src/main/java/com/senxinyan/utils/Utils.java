package com.senxinyan.utils;

import java.util.Random;
import java.util.UUID;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class Utils {

    private static final Random random = new Random();
    private static final DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    // 生成UUID
    public static String generateUUID() {
        return UUID.randomUUID().toString().replace("-", "");
    }

    // 生成随机字符串
    public static String generateRandomString(int length) {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < length; i++) {
            sb.append(chars.charAt(random.nextInt(chars.length())));
        }
        return sb.toString();
    }

    // 格式化日期时间
    public static String formatDateTime(LocalDateTime dateTime) {
        return dateTime.format(formatter);
    }

    // 解析日期时间字符串
    public static LocalDateTime parseDateTime(String dateTimeStr) {
        return LocalDateTime.parse(dateTimeStr, formatter);
    }

    // 计算两个日期时间之间的分钟差
    public static long getMinutesDifference(LocalDateTime start, LocalDateTime end) {
        return java.time.Duration.between(start, end).toMinutes();
    }

    // 计算考试剩余时间（分钟）
    public static long getRemainingTime(LocalDateTime endTime) {
        return Math.max(0, getMinutesDifference(LocalDateTime.now(), endTime));
    }
}