"""List the FOYU Agent Store.

pip install git+https://github.com/FOYUAgenticCommerceStack/foyu-python
FOYU_API_KEY=fyk_... python python/agent_store.py
"""
import json
import os

from foyu import FoyuClient

foyu = FoyuClient(os.environ["FOYU_API_KEY"])
print(json.dumps(foyu.agent_store(), indent=2))
