"""List the FOYU Agent Store.

From the root of this repository (Python 3.10 or later):
    pip install git+https://github.com/FOYUAgenticCommerceStack/foyu-python
    FOYU_API_KEY=<your developer key> python python/agent_store.py
"""
import json
import os

from foyu import FoyuClient

key = os.environ.get("FOYU_API_KEY")
if not key:
    raise SystemExit("Set FOYU_API_KEY to a developer key. Access is by invitation: https://foyu.ai/business/developers/register-interest")
foyu = FoyuClient(key)
print(json.dumps(foyu.agent_store(), indent=2))
