#!/bin/bash
cd /home/nexuscall/ovh-service
pip install -r requirements.txt
pm2 start "uvicorn main:app --host 0.0.0.0 --port 8002 --workers 2" --name nexuscall-ovh
echo "✅ NexusCall OVH Service avviato sulla porta 8002"
