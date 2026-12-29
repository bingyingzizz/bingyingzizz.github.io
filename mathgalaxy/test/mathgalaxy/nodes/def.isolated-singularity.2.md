# 孤立奇点及其分类　`def.isolated-singularity`　·　续页（第 2 页）
[在星图里打开](../#n=def.isolated-singularity)　·　第 1 页 [nodes/def.isolated-singularity.md](./def.isolated-singularity.md)

## 陈述（续）
若一个函数在去心圆盘上全纯，可以按它趋近中心时的极限行为分类。

设 $f$ 在去心邻域 $B(a, \varepsilon) \setminus \{a\}$ 上全纯，称 $a$ 是 $f$ 的**孤立奇点**。按 $z \to a$ 时的行为分三类：

**(1) 可去奇点**：$\lim_{z \to a} f(z) = w_0 \in \mathbb{C}$ 存在；

**(2) 极点**：$\lim_{z \to a} f(z) = \infty$；

**(3) 本性奇点**：$\lim_{z \to a} f(z)$ 不存在，也不为 $\infty$。

若 $a$ 是极点，称使 $(z-a)^m f(z)$ 在 $a$ 处有非零有限极限的正整数 $m$ 为极点的阶。其存在性与唯一性见 `prop.laurent-singularity`。

> 续见 [nodes/def.isolated-singularity.3.md](./def.isolated-singularity.3.md)
