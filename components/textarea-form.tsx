"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useChat } from "ai/react";

import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import toast from "react-hot-toast";
import { useSession } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";
import { Markdown } from "./markdown";
import { ScrollArea } from "./ui/scroll-area";

const formSchema = z.object({
  description: z
    .string()
    .min(1, {
      message: "write something",
    })
    .max(50),
});

export default function TextAreaForm() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    stop,
    setInput,
  } = useChat({
    onError: (error) => {
      toast.error("something went wrong");
      console.log(error);
    },
  });
  const router = useRouter();
  const { isSignedIn } = useSession();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
    },
  });
  const { isValid, isSubmitting } = form.formState;
  async function onSubmit() {
    try {
      if (!isSignedIn) {
        router.push("/sign-in");
        return;
      }
      const res = await handleSubmit(new Event("submit"), {
        data: {
          prompt: `\n
          -I want to explore ${input}. Can you suggest some must-visit places?
          -I want to explore ${input}. Can you suggest some must-visit places?
          -What are the best attractions in ${input} for someone visiting for the first time?
          -Tell me about unique landmarks or hidden gems in ${input}.
          -What are the best restaurants or food spots in ${input}?
          -I’m a foodie visiting ${input}. Where should I eat?
          -Suggest some popular local dishes in ${input} and where I can find them.
          -I’m planning to visit ${input}. Can you recommend some places to explore and grab great food?
          -What are the top attractions and dining spots in ${input}?
        -I want to spend a day in ${input}. What should I explore and where should I eat?
          -I’m interested in outdoor activities and great food in ${input}. What do you suggest?
          -Can you recommend family-friendly attractions and restaurants in ${input}?
          -I’m looking for romantic spots and fine dining in ${input}. What are the best options?    
          `,
        },
      });
      console.log(res);
    } catch {
      toast.error("something went wrong");
    }
  }

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="p-3 space-y-4 mt-4 mx-2 sm:mx-auto"
        >
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder={
                      isLoading
                        ? "Generating"
                        : "Type the name of a city, and we’ll uncover its hidden gems, including the best places to eat, explore, and experience—all tailored for you."
                    }
                    {...field}
                    value={input}
                    onChange={(e) => {
                      field.onChange(e);
                      handleInputChange(e);
                    }}
                    className="resize-y md:resize-none"
                    disabled={isSubmitting || isLoading}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-row justify-between items-center">
            {isLoading ? (
              <Button onClick={() => stop()}>Stop Generating</Button>
            ) : (
              <Button
                type="submit"
                disabled={!isValid || isSubmitting || isLoading}
              >
                Search
              </Button>
            )}
            <Button
              type="button"
              variant={"secondary"}
              onClick={() => setInput("")}
            >
              Clear
            </Button>
          </div>
        </form>
      </Form>

      <ScrollArea className="h-[500px] p-2">
        {messages
          .slice()
          .reverse()
          .map((m, index) => (
            <div
              key={m.id}
              className={cn(
                " max-h-[500px] max-w-[1000px] overflow-y-auto flex items-start  p-4 rounded-md shadow-md whitespace-pre-wrap dark:bg-black",
                "mt-2",
                m.role === "user" ? "bg-blue-100" : "bg-gray-100"
              )}
            >
              <div className="mr-3 flex items-center">
                {m.role === "user" ? (
                  <User className="text-blue-600 w-6 h-6" />
                ) : (
                  <Bot
                    className={cn(
                      "text-gray-600 w-6 h-6 dark:stroke-white",
                      isLoading && index === messages.length - 1
                        ? "animate-bounce "
                        : ""
                    )}
                  />
                )}
              </div>

              <div className="flex-1 flex-col-reverse overflow-auto max-h-96 dark:text-white">
                <Markdown text={m.content} />
              </div>
            </div>
          ))}
      </ScrollArea>
    </>
  );
}
