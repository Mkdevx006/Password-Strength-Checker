import re
import math

def check_password_strength(password):
    """
    Check the strength of a password and return its strength level.
    
    Args:
        password (str): The password to check
        
    Returns:
        str: The strength level ('very weak', 'weak', 'medium', 'strong', 'very strong')
    """
    score = calculate_score(password)
    
    if score < 20:
        return "very weak"
    elif score < 40:
        return "weak"
    elif score < 60:
        return "medium"
    elif score < 80:
        return "strong"
    else:
        return "very strong"


def calculate_score(password):
    """
    Calculate a numerical score (1-100) representing password strength.
    
    Args:
        password (str): The password to score
        
    Returns:
        int: Score from 1-100
    """
    score = 0
    
    # Length contributes up to 25 points
    length = len(password)
    if length >= 16:
        score += 25
    elif length >= 12:
        score += 22
    elif length >= 10:
        score += 18
    elif length >= 8:
        score += 15
    elif length >= 6:
        score += 10
    else:
        score += 5
    
    # Character variety contributes up to 25 points
    has_lower = bool(re.search(r'[a-z]', password))
    has_upper = bool(re.search(r'[A-Z]', password))
    has_digit = bool(re.search(r'\d', password))
    has_symbol = bool(re.search(r'[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]', password))
    
    char_types = sum([has_lower, has_upper, has_digit, has_symbol])
    score += char_types * 6  # Up to 24 points for character variety
    
    # Bonus for mixing character types
    if has_lower and has_upper and has_digit:
        score += 3
    if has_lower and has_upper and has_digit and has_symbol:
        score += 3
    
    # Deduct points for common patterns
    common_patterns = [
        r'123456',
        r'abcdef',
        r'qwerty',
        r'password',
        r'admin',
        r'login',
        r'welcome'
    ]
    
    for pattern in common_patterns:
        if re.search(pattern, password.lower()):
            score -= 10
            break
    
    # Deduct points for repeated characters
    if re.search(r'(.)\1{2,}', password):
        score -= 5
    
    # Deduct points for sequential characters
    if re.search(r'012|123|234|345|456|567|678|789|890|abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz', password.lower()):
        score -= 5
    
    # Ensure score is between 1 and 100
    score = max(1, min(100, score))
    
    return score


def get_improvement_suggestions(password):
    """
    Get suggestions to improve password strength.
    
    Args:
        password (str): The password to analyze
        
    Returns:
        list: List of improvement suggestions
    """
    suggestions = []
    
    # Length suggestion
    if len(password) < 8:
        suggestions.append(f"Increase length to at least 8 characters (currently {len(password)})")
    elif len(password) < 12:
        suggestions.append("Consider increasing length to 12+ characters for stronger security")
    
    # Character variety suggestions
    if not re.search(r'[a-z]', password):
        suggestions.append("Add lowercase letters")
    if not re.search(r'[A-Z]', password):
        suggestions.append("Add uppercase letters")
    if not re.search(r'\d', password):
        suggestions.append("Add numbers")
    if not re.search(r'[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]', password):
        suggestions.append("Add special characters (!@#$%^&* etc.)")
    
    # Common pattern warning
    common_patterns = [
        r'123456',
        r'abcdef',
        r'qwerty',
        r'password',
        r'admin',
        r'login',
        r'welcome'
    ]
    
    for pattern in common_patterns:
        if re.search(pattern, password.lower()):
            suggestions.append(f"Avoid common patterns like '{pattern}'")
            break
    
    # Repetition warning
    if re.search(r'(.)\1{2,}', password):
        suggestions.append("Avoid repeating the same character multiple times")
    
    # Sequential characters warning - only check if password doesn't have enough complexity
    if score < 60 and re.search(r'012|123|234|345|456|567|678|789|890|abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz', password.lower()):
        suggestions.append("Avoid sequential characters (like 'abc' or '123')")
    
    return suggestions


def real_time_check(password):
    """
    Perform real-time password strength checking.
    
    Args:
        password (str): The password to check
        
    Returns:
        dict: Dictionary containing strength level, score, and suggestions
    """
    return {
        'strength': check_password_strength(password),
        'score': calculate_score(password),
        'suggestions': get_improvement_suggestions(password)
    }


if __name__ == "__main__":
    # Example usage
    test_passwords = [
        "12345",           # very weak
        "password",        # weak
        "MyPass123",       # medium
        "MyPass123!",      # strong
        "MyStr0ngP@ssw0rd!" # very strong
    ]
    
    print("Password Strength Checker Test Results:")
    print("=" * 50)
    
    for pwd in test_passwords:
        strength = check_password_strength(pwd)
        score = calculate_score(pwd)
        suggestions = get_improvement_suggestions(pwd)
        
        print(f"Password: {pwd}")
        print(f"Strength: {strength}")
        print(f"Score: {score}/100")
        if suggestions:
            print("Suggestions:", "; ".join(suggestions))
        else:
            print("Suggestions: None - excellent password!")
        print("-" * 30)