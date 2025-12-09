'use client'

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function EmailCapture() {
    const { toast } = useToast();
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get("name");
        
        toast({
          title: "Subscription Successful!",
          description: `Thank you for joining us, ${name}. We'll be in touch.`,
        });

        e.currentTarget.reset();
    };
    
    return (
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-primary">
                        Begin Your Journey
                    </h2>
                    <p className="mt-4 text-foreground/80 md:text-xl/relaxed">
                        Subscribe to our newsletter to receive updates on our programs, events, and stories of transformation.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                        <div className="grid gap-2 text-left">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" name="name" type="text" placeholder="Enter your name" required />
                        </div>
                        <div className="grid gap-2 text-left">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" placeholder="Enter your email" required />
                        </div>
                        <Button type="submit" size="lg" className="w-full mt-2">Subscribe Now</Button>
                    </form>
                </div>
            </div>
        </section>
    );
}
