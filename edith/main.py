import os
import eel

<<<<<<< HEAD

from engine.core import *

def start():
    
    eel.init("www")

    os.system('start msedge.exe --app="http://localhost:8000/index.html"')

    eel.start('www/assets/index.html', mode=None, host='localhost', block=True)
    
    allcmd()

start()
=======
from engine.core import start_allcmd

def start():
     eel.init("www")
     # Let Eel serve the UI; avoid launching an external browser manually.
     eel.start('index.html', mode=None, host='localhost', block=False)
     # Start the voice command loop after UI starts
     start_allcmd()

if __name__ == '__main__':
     start()

>>>>>>> 433830a (Automated Teamwork Commit (Docs & Sync))
