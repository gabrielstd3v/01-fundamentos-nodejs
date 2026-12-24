// Netflix & Spotify

// Importação de clientes via CSV (Excel)
// 1 GB - 1.000.000 de linhas
// POST /upload import.csv

// 10 Mbps (1,25 MB/s) - 819,2s (~13min 40s)

// Sem Streams: espera 819,2s (~13min 40s) -> Só depois faz as inserções no banco de dados

// Com Streams: 10 Mbps -> ~1.220 linhas/s já sendo inseridas no banco de dados

// Readable Streams / Writable Streams
