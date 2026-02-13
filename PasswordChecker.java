import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

public class PasswordChecker {
    
    /**
     * Check the strength of a password and return its strength level.
     * 
     * @param password The password to check
     * @return The strength level ("very weak", "weak", "medium", "strong", "very strong")
     */
    public static String checkPasswordStrength(String password) {
        int score = calculateScore(password);
        
        if (score < 20) {
            return "very weak";
        } else if (score < 40) {
            return "weak";
        } else if (score < 60) {
            return "medium";
        } else if (score < 80) {
            return "strong";
        } else {
            return "very strong";
        }
    }
    
    /**
     * Calculate a numerical score (1-100) representing password strength.
     * 
     * @param password The password to score
     * @return Score from 1-100
     */
    public static int calculateScore(String password) {
        int score = 0;
        
        // Length contributes up to 25 points
        int length = password.length();
        if (length >= 12) {
            score += 25;
        } else if (length >= 10) {
            score += 20;
        } else if (length >= 8) {
            score += 15;
        } else if (length >= 6) {
            score += 10;
        } else {
            score += 5;
        }
        
        // Character variety contributes up to 25 points
        boolean hasLower = Pattern.compile("[a-z]").matcher(password).find();
        boolean hasUpper = Pattern.compile("[A-Z]").matcher(password).find();
        boolean hasDigit = Pattern.compile("\\d").matcher(password).find();
        boolean hasSymbol = Pattern.compile("[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>\\/?]").matcher(password).find();
        
        int charTypes = 0;
        if (hasLower) charTypes++;
        if (hasUpper) charTypes++;
        if (hasDigit) charTypes++;
        if (hasSymbol) charTypes++;
        
        score += charTypes * 6; // Up to 24 points for character variety
        
        // Bonus for mixing character types
        if (hasLower && hasUpper && hasDigit) {
            score += 3;
        }
        if (hasLower && hasUpper && hasDigit && hasSymbol) {
            score += 3;
        }
        
        // Deduct points for common patterns
        String[] commonPatterns = {
            "123456",
            "abcdef",
            "qwerty",
            "password",
            "admin",
            "login",
            "welcome"
        };
        
        String lowerPassword = password.toLowerCase();
        for (String pattern : commonPatterns) {
            if (lowerPassword.contains(pattern)) {
                score -= 10;
                break;
            }
        }
        
        // Deduct points for repeated characters
        if (Pattern.compile("(.)\\1{2,}").matcher(password).find()) {
            score -= 5;
        }
        
        // Deduct points for sequential characters
        String lowerPass = lowerPassword;
        if (lowerPass.contains("012") || lowerPass.contains("123") || lowerPass.contains("234") ||
            lowerPass.contains("345") || lowerPass.contains("456") || lowerPass.contains("567") ||
            lowerPass.contains("678") || lowerPass.contains("789") || lowerPass.contains("890") ||
            lowerPass.contains("abc") || lowerPass.contains("bcd") || lowerPass.contains("cde") ||
            lowerPass.contains("def") || lowerPass.contains("efg") || lowerPass.contains("fgh") ||
            lowerPass.contains("ghi") || lowerPass.contains("hij") || lowerPass.contains("ijk") ||
            lowerPass.contains("jkl") || lowerPass.contains("klm") || lowerPass.contains("lmn") ||
            lowerPass.contains("mno") || lowerPass.contains("nop") || lowerPass.contains("opq") ||
            lowerPass.contains("pqr") || lowerPass.contains("qrs") || lowerPass.contains("rst") ||
            lowerPass.contains("stu") || lowerPass.contains("tuv") || lowerPass.contains("uvw") ||
            lowerPass.contains("vwx") || lowerPass.contains("wxy") || lowerPass.contains("xyz")) {
            score -= 5;
        }
        
        // Ensure score is between 1 and 100
        score = Math.max(1, Math.min(100, score));
        
        return score;
    }
    
    /**
     * Get suggestions to improve password strength.
     * 
     * @param password The password to analyze
     * @return List of improvement suggestions
     */
    public static List<String> getImprovementSuggestions(String password) {
        List<String> suggestions = new ArrayList<>();
        
        // Length suggestion
        if (password.length() < 8) {
            suggestions.add("Increase length to at least 8 characters (currently " + password.length() + ")");
        } else if (password.length() < 12) {
            suggestions.add("Consider increasing length to 12+ characters for stronger security");
        }
        
        // Character variety suggestions
        if (!Pattern.compile("[a-z]").matcher(password).find()) {
            suggestions.add("Add lowercase letters");
        }
        if (!Pattern.compile("[A-Z]").matcher(password).find()) {
            suggestions.add("Add uppercase letters");
        }
        if (!Pattern.compile("\\d").matcher(password).find()) {
            suggestions.add("Add numbers");
        }
        if (!Pattern.compile("[!@#$%^&*()_+\\-=\\[\\]{};':\"\\\\|,.<>\\/?]").matcher(password).find()) {
            suggestions.add("Add special characters (!@#$%^&* etc.)");
        }
        
        // Common pattern warning
        String[] commonPatterns = {
            "123456",
            "abcdef",
            "qwerty",
            "password",
            "admin",
            "login",
            "welcome"
        };
        
        String lowerPassword = password.toLowerCase();
        for (String pattern : commonPatterns) {
            if (lowerPassword.contains(pattern)) {
                suggestions.add("Avoid common patterns like '" + pattern + "'");
                break;
            }
        }
        
        // Repetition warning
        if (Pattern.compile("(.)\\1{2,}").matcher(password).find()) {
            suggestions.add("Avoid repeating the same character multiple times");
        }
        
        // Sequential characters warning
        String lowerPass = lowerPassword;
        if (lowerPass.contains("012") || lowerPass.contains("123") || lowerPass.contains("234") ||
            lowerPass.contains("345") || lowerPass.contains("456") || lowerPass.contains("567") ||
            lowerPass.contains("678") || lowerPass.contains("789") || lowerPass.contains("890") ||
            lowerPass.contains("abc") || lowerPass.contains("bcd") || lowerPass.contains("cde") ||
            lowerPass.contains("def") || lowerPass.contains("efg") || lowerPass.contains("fgh") ||
            lowerPass.contains("ghi") || lowerPass.contains("hij") || lowerPass.contains("ijk") ||
            lowerPass.contains("jkl") || lowerPass.contains("klm") || lowerPass.contains("lmn") ||
            lowerPass.contains("mno") || lowerPass.contains("nop") || lowerPass.contains("opq") ||
            lowerPass.contains("pqr") || lowerPass.contains("qrs") || lowerPass.contains("rst") ||
            lowerPass.contains("stu") || lowerPass.contains("tuv") || lowerPass.contains("uvw") ||
            lowerPass.contains("vwx") || lowerPass.contains("wxy") || lowerPass.contains("xyz")) {
            suggestions.add("Avoid sequential characters (like 'abc' or '123')");
        }
        
        return suggestions;
    }
    
    /**
     * Perform real-time password strength checking.
     * 
     * @param password The password to check
     * @return Object containing strength level, score, and suggestions
     */
    public static PasswordStrengthResult realTimeCheck(String password) {
        return new PasswordStrengthResult(
            checkPasswordStrength(password),
            calculateScore(password),
            getImprovementSuggestions(password)
        );
    }
    
    // Inner class to hold the result of password strength check
    public static class PasswordStrengthResult {
        public final String strength;
        public final int score;
        public final List<String> suggestions;
        
        public PasswordStrengthResult(String strength, int score, List<String> suggestions) {
            this.strength = strength;
            this.score = score;
            this.suggestions = suggestions;
        }
    }
    
    // Main method for testing
    public static void main(String[] args) {
        // Example usage
        String[] testPasswords = {
            "12345",           // very weak
            "password",        // weak
            "MyPass123",       // medium
            "MyPass123!",      // strong
            "MyStr0ngP@ssw0rd!" // very strong
        };
        
        System.out.println("Password Strength Checker Test Results:");
        System.out.println("=======================================");
        
        for (String pwd : testPasswords) {
            String strength = checkPasswordStrength(pwd);
            int score = calculateScore(pwd);
            List<String> suggestions = getImprovementSuggestions(pwd);
            
            System.out.println("Password: " + pwd);
            System.out.println("Strength: " + strength);
            System.out.printf("Score: %d/100%n", score);
            if (!suggestions.isEmpty()) {
                System.out.println("Suggestions: " + String.join("; ", suggestions));
            } else {
                System.out.println("Suggestions: None - excellent password!");
            }
            System.out.println("------------------------------");
        }
    }
}