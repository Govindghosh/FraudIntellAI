import concurrent.futures
import subprocess
import os
import signal
import sys

# Define the services to run
services = [
    {"name": "API Gateway", "cwd": "apps/api-gateway", "cmd": "npm run dev"},
    {"name": "Ingestion Service", "cwd": "apps/ingestion-service", "cmd": "npm run dev"},
    {"name": "Graph Service", "cwd": "apps/graph-service", "cmd": "npm run dev"},
    {"name": "Risk Engine", "cwd": "apps/risk-engine", "cmd": "python src/api.py"},
    {"name": "Frontend", "cwd": "apps/frontend", "cmd": "npm run dev"}
]

processes = []

def run_service(service):
    print(f"🚀 Starting {service['name']}...")
    try:
        # Resolve path relative to project root
        cwd = os.path.join(os.getcwd(), service['cwd'])
        process = subprocess.Popen(
            service['cmd'],
            cwd=cwd,
            shell=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            bufsize=1
        )
        processes.append(process)
        
        # Stream output
        for line in process.stdout:
            print(f"[{service['name']}] {line.strip()}")
            
    except Exception as e:
        print(f"❌ Error starting {service['name']}: {e}")

def signal_handler(sig, frame):
    print("\n🛑 Shutting down all services...")
    for p in processes:
        p.terminate()
    sys.exit(0)

if __name__ == "__main__":
    signal.signal(signal.SIGINT, signal_handler)
    
    print("🌟 Fraud Intelligence AI - Orchestrator 🌟")
    print("------------------------------------------")
    
    with concurrent.futures.ThreadPoolExecutor() as executor:
        executor.map(run_service, services)
