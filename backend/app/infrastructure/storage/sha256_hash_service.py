import hashlib


class SHA256HashService:
    """
    Service responsible for calculating SHA-256 hashes.

    This service is used to verify file integrity.
    """

    def calculate_hash_from_bytes(self, file_content: bytes) -> str:
        """
        Calculate SHA-256 hash from file bytes.
        """
        return hashlib.sha256(file_content).hexdigest()