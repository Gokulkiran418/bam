class Environment {
    private static instance: Environment;
    private env: Record<string, string | undefined>;

    private constructor() {
        this.env = {
            URL_API: process.env.URL_API,
            AUTH_SECRET: process.env.AUTH_SECRET,
            NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
            NEXT_PUBLIC_VERSION: process.env.NEXT_PUBLIC_VERSION,
            NEXT_PUBLIC_TYPE: process.env.NEXT_PUBLIC_TYPE
        };
    }

    public static getInstance(): Environment {
        if (!Environment.instance) {
            Environment.instance = new Environment();
        }
        return Environment.instance;
    }

    public get(key: string): string | undefined {
        return this.env[key];
    }
}
export default Environment.getInstance();
