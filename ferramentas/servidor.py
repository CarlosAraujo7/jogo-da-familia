"""Servidor local do jogo: python ferramentas/servidor.py [porta]

O `python -m http.server` tem uma fila de só 5 pedidos: quando o jogo pedia muitas artes de uma vez, algumas eram recusadas e
sumiam da tela. Este tem fila grande e reaproveita as conexões. Só atende este computador (127.0.0.1).
"""
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Pedido(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    timeout = 30

    def log_message(self, *a):
        pass


class Servidor(ThreadingHTTPServer):
    request_queue_size = 256
    daemon_threads = True


if __name__ == '__main__':
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
    porta = int(sys.argv[1]) if len(sys.argv) > 1 else 8767
    print(f'Jogo em http://localhost:{porta}/jogo/ (feche esta janela para desligar)', flush=True)
    Servidor(('127.0.0.1', porta), Pedido).serve_forever()
