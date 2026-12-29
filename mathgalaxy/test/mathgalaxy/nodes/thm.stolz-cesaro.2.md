# Stolz–Cesàro 定理　`thm.stolz-cesaro`　·　续页（第 2 页）
[在星图里打开](../#n=thm.stolz-cesaro)　·　第 1 页 [nodes/thm.stolz-cesaro.md](./thm.stolz-cesaro.md)

## 陈述（续）
设 $\{x_n\}$、$\{y_n\}$ 是实数列，$y_n$ 严格单调。

- **$0/0$ 型**：若 $x_n \to 0$、$y_n \to 0$，且
$$\lim_{n \to \infty} \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = L,$$
则 $\dfrac{x_n}{y_n} \to L$。这时严格单调性保证各 $y_n\ne0$。
- **$*/\infty$ 型**：若 $y_n$ 严格递增且 $y_n \to +\infty$，在相同差分比条件下，从 $y_n>0$ 的尾段起 $\dfrac{x_n}{y_n} \to L$。对 $x_n$ 不另作要求。

这里 $L$ 可以是有限实数，也可以是扩充实数中的 $\pm\infty$。

> 续见 [nodes/thm.stolz-cesaro.3.md](./thm.stolz-cesaro.3.md)
