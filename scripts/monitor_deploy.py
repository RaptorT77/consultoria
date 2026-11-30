import requests
import os
import sys
import time

token = os.getenv('GITHUB_TOKEN') or (sys.argv[1] if len(sys.argv) > 1 else None)
headers = {
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
}
if token:
    headers['Authorization'] = f'Bearer {token}'

for attempt in range(15):
    r = requests.get('https://api.github.com/repos/RaptorT77/consultoria/actions/runs', headers=headers)
    runs = r.json().get('workflow_runs', [])
    deploy_runs = [run for run in runs if 'Deploy' in run['name']]
    if deploy_runs:
        latest = deploy_runs[0]
        status = latest.get('status')
        conclusion = latest.get('conclusion')
        run_id = latest.get('id')
        print(f'Attempt {attempt+1}: Run {run_id} status={status}, conclusion={conclusion}')
        if status == 'completed':
            print(f'Deployment finished: {conclusion}')
            break
    time.sleep(6)
