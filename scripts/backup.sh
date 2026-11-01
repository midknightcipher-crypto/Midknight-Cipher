#!/bin/bash

# Database backup script
BACKUP_DIR="./backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="midknight_cipher_${TIMESTAMP}.sql"

# Create backup directory
mkdir -p $BACKUP_DIR

# Run backup
docker-compose exec -T postgres pg_dump -U postgres midknight_cipher > $BACKUP_DIR/$BACKUP_FILE

# Compress backup
gzip $BACKUP_DIR/$BACKUP_FILE

echo "Backup completed: $BACKUP_DIR/${BACKUP_FILE}.gz"

# Keep only last 7 days of backups
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete
