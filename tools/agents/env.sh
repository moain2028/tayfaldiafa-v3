# source tools/agents/env.sh  — loads proxy creds from ~/.genspark_llm.yaml (never committed)
export GS_LLM_API_KEY=$(python3 -c "import yaml,os;print(yaml.safe_load(open(os.path.expanduser('~/.genspark_llm.yaml')))['openai']['api_key'])")
export GS_LLM_BASE_URL=$(python3 -c "import yaml,os;print(yaml.safe_load(open(os.path.expanduser('~/.genspark_llm.yaml')))['openai']['base_url'])")
export OPENCODE_CONFIG="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/opencode.json"
