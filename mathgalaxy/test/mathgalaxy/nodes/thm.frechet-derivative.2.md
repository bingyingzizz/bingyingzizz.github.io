# Fréchet 导数　`thm.frechet-derivative`　·　续页（第 2 页）
[在星图里打开](../#n=thm.frechet-derivative)　·　第 1 页 [nodes/thm.frechet-derivative.md](./thm.frechet-derivative.md)

## 陈述（续）
设 $E,F$ 是同一标量域（实或复）上的赋范空间，$\Omega\subseteq E$ 开，$a\in\Omega$。称 $f:\Omega\to F$ 在 $a$ 处 **Fréchet 可微**，若存在有界线性算子 $T\in B(E,F)$ 满足
$$\lim_{h\to0,\ h\ne0}\frac{\|f(a+h)-f(a)-Th\|}{\|h\|}=0.$$
当 $E=\{0\}$ 时没有非零增量，改用余项条件：对每个 $\varepsilon>0$，存在 $\delta>0$，使 $\|h\|<\delta$ 且 $a+h\in\Omega$ 时有 $\|f(a+h)-f(a)-Th\|\le\varepsilon\|h\|$。此时余项恒为零，唯一的线性主部是零算子。

称 $T$ 为 $f$ 在 $a$ 处的 Fréchet 导数，记作 $Df(a)$ 或 $f'(a)$。

> 续见 [nodes/thm.frechet-derivative.3.md](./thm.frechet-derivative.3.md)
