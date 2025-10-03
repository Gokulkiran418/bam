class AudioPlayer {
    private static instance: AudioPlayer;
    private audio: HTMLAudioElement | null = null;
    private isPlaying: boolean = false;
    private contador: number = 0;
    // Constructor privado para evitar la creación de instancias fuera de la clase
    private constructor() { }

    // Método estático para obtener la instancia única
    public static getInstance(): AudioPlayer {
        if (!AudioPlayer.instance) {
            AudioPlayer.instance = new AudioPlayer();
        }
        return AudioPlayer.instance;
    }

    // Método para reproducir audio
    public play(url: string, callback?:() => void): void {
        if (this.isPlaying) {
            console.log("El audio ya se está reproduciendo.");
            return;
        }
        this.isPlaying = true;
        this.contador++;
        // Si no hay un audio cargado o es diferente, creamos uno nuevo
        if (!this.audio || this.audio.src !== url) {
            this.audio = new Audio(url);
        }
        console.log('entra');
        console.log(this.contador);
        // Reproducir el audio
        this.audio.play();
        if(callback) callback();
        // Manejar el evento cuando el audio termina
        this.audio.onended = () => {
            this.isPlaying = false;
            console.log('se termina');
        };
    }

    // Método para detener el audio
    public stop(): void {
        if (this.audio && this.isPlaying) {
            this.audio.pause();
            this.audio.currentTime = 0; // Reiniciar el audio
            this.isPlaying = false;
        }
    }
}

export default AudioPlayer;