import type { ExecutionContext, Task } from "@ai360/contracts";
import { OperationError } from "@ai360/core";
import type { z } from "zod";

export interface HandlerContext {
  execution: ExecutionContext;
  signal: AbortSignal;
}

type Handler = (input: unknown, context: HandlerContext) => Promise<void>;

export class TaskRegistry {
  readonly #handlers = new Map<string, Handler>();

  register<Input>(
    type: string,
    schema: z.ZodType<Input>,
    handler: (input: Input, context: HandlerContext) => Promise<void>,
  ): void {
    if (this.#handlers.has(type)) throw new Error("Duplicate task handler");
    this.#handlers.set(type, async (input, context) => {
      const result = schema.safeParse(input);
      if (!result.success)
        throw new OperationError({ code: "INVALID_TASK", kind: "permanent" });
      await handler(result.data, context);
    });
  }

  async execute(task: Task, context: HandlerContext): Promise<void> {
    const handler = this.#handlers.get(task.type);
    if (!handler)
      throw new OperationError({
        code: "HANDLER_NOT_FOUND",
        kind: "permanent",
      });
    await handler(task.input, context);
  }
}
