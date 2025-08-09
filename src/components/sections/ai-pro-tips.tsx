"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateDesignTips } from '@/ai/flows/generate-design-tips';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';

const formSchema = z.object({
  designTopic: z.string().min(3, 'Please enter a topic with at least 3 characters.'),
  userExperienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  stylePreference: z.string().min(3, 'Please enter a style with at least 3 characters.'),
});

type FormValues = z.infer<typeof formSchema>;

export function AiProTipsSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedTip, setGeneratedTip] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      designTopic: '',
      userExperienceLevel: 'Beginner',
      stylePreference: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setGeneratedTip(null);
    try {
      const result = await generateDesignTips(data);
      setGeneratedTip(result.designTip);
    } catch (error) {
      console.error('Error generating design tip:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate a design tip. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-tips" className="bg-card">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Wand2 className="mx-auto h-12 w-12 text-accent" />
          <h2 className="mt-4 font-headline text-3xl font-extrabold text-primary sm:text-4xl md:text-5xl">
            Get Instant AI-Powered Design Tips
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Stuck on a design problem? Leverage our custom-trained AI to get instant, actionable advice tailored to your needs. Impress your clients and level up your skills.
          </p>
        </div>

        <div className="mt-12 mx-auto max-w-2xl">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Design Tip Generator</CardTitle>
              <CardDescription>Fill out the fields below to get your personalized tip.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="designTopic"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Design Topic</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Logo for a coffee shop" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="userExperienceLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Experience Level</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your experience level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Beginner">Beginner</SelectItem>
                            <SelectItem value="Intermediate">Intermediate</SelectItem>
                            <SelectItem value="Advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stylePreference"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Style Preference</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Minimalist, Vintage" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-4 w-4" />
                        Get My Tip
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
            {generatedTip && (
              <CardFooter className="mt-6 border-t pt-6">
                <div className="flex w-full items-start space-x-4">
                  <Sparkles className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-headline font-bold">Your AI-Generated Tip:</h4>
                    <p className="text-muted-foreground">{generatedTip}</p>
                  </div>
                </div>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
