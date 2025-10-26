import requests
from bs4 import BeautifulSoup
import re
from typing import Tuple

def scrape_wikipedia(url: str) -> Tuple[str, str]:
    try:
        headers = {
            'User-Agent': 'AI Wiki Quiz Generator/1.0 (Educational Purpose)'
        }
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        title_elem = soup.find('h1', {'class': 'firstHeading'})
        title = title_elem.get_text().strip() if title_elem else "Unknown Article"
        
        content_div = soup.find('div', {'id': 'mw-content-text'})
        if not content_div:
            raise ValueError("Could not find article content")
        
        for elem in content_div.find_all(['table', 'sup', '.navbox', '.infobox', '.reference']):
            elem.decompose()
        
        content = content_div.get_text()
        content = re.sub(r'\s+', ' ', content).strip()
        
        if len(content) < 100:
            raise ValueError("Article content is too short")
        
        return title, content
        
    except Exception as e:
        raise ValueError(f"Failed to scrape Wikipedia article: {str(e)}")
