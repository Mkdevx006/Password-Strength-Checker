import re

password = 'MyStr0ngP@ssw0rd!'
score = 0

# Length contributes up to 25 points
length = len(password)
print(f'Length: {length}')
if length >= 16:
    score += 25
    print('Added 25 for length >= 16')
elif length >= 12:
    score += 22
    print('Added 22 for length 12-15')
elif length >= 10:
    score += 18
    print('Added 18 for length 10-11')
elif length >= 8:
    score += 15
    print('Added 15 for length 8-9')
elif length >= 6:
    score += 10
    print('Added 10 for length 6-7')
else:
    score += 5
    print('Added 5 for length < 6')

print(f'Score after length: {score}')

# Character variety contributes up to 25 points
has_lower = bool(re.search(r'[a-z]', password))
has_upper = bool(re.search(r'[A-Z]', password))
has_digit = bool(re.search(r'\d', password))
has_symbol = bool(re.search(r'[!@#$%^&*()_+\-=\[\]{};\':"\\|,.<>\/?]', password))

print(f'Has lowercase: {has_lower}')
print(f'Has uppercase: {has_upper}')
print(f'Has digit: {has_digit}')
print(f'Has symbol: {has_symbol}')

char_types = sum([has_lower, has_upper, has_digit, has_symbol])
score += char_types * 6  # Up to 24 points for character variety
print(f'Added {char_types * 6} for character variety (char_types: {char_types})')

# Bonus for mixing character types
if has_lower and has_upper and has_digit:
    score += 3
    print('Added 3 bonus for having lowercase, uppercase, and digit')
if has_lower and has_upper and has_digit and has_symbol:
    score += 3
    print('Added 3 bonus for having all four character types')

print(f'Score after bonuses: {score}')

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
        print(f'Deducted 10 for common pattern: {pattern}')
        break

# Deduct points for repeated characters
if re.search(r'(.)\1{2,}', password):
    score -= 5
    print('Deducted 5 for repeated characters')

# Deduct points for sequential characters
if re.search(r'012|123|234|345|456|567|678|789|890|abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz', password.lower()):
    score -= 5
    print('Deducted 5 for sequential characters')

# Ensure score is between 1 and 100
score = max(1, min(100, score))

print(f'Final score: {score}')