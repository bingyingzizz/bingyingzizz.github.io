# imp.fatou · implication · draft translation

Apply MCT to the increasing sequence $\{g_n\}$:

$$\int \liminf_{n\to\infty} f_n = \int \lim_{n\to\infty} g_n = \lim_{n\to\infty} \int g_n \le \lim_{n\to\infty} \inf_{k \ge n} \int f_k = \liminf_{n\to\infty} \int f_n$$

∎

The key is to express the lower limit as the increasing limit of the tail infima.

Replace each term by the infimum of the tail starting at that term, giving an increasing sequence to which MCT applies.

[Chinese original](./imp.fatou.md)
