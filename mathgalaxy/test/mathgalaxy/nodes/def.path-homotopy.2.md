# 道路同伦　`def.path-homotopy`　·　续页（第 2 页）
[在星图里打开](../#n=def.path-homotopy)　·　第 1 页 [nodes/def.path-homotopy.md](./def.path-homotopy.md)

## 陈述（续）
$X$ 中的一条**道路**是连续映射 $\alpha : [0, 1] \to X$；$\alpha(0)$ 是**起点**，$\alpha(1)$ 是**终点**。
起点与终点都是 $x_{0}$ 的道路叫**闭道路**（也叫以 $x_{0}$ 为基点的环路）。

设 $\alpha, \beta$ 是有相同起点 $x_{0}$、相同终点 $x_{1}$ 的两条道路。称它们**道路同伦**，
如果存在连续 $F : [0, 1] \times [0, 1] \to X$ 使

$$F(t, 0) = \alpha(t),\qquad F(t, 1) = \beta(t),$$
$$F(0, s) = x_{0},\qquad F(1, s) = x_{1},$$

记 $\alpha \simeq_{p} \beta$。也就是 $\alpha \simeq \beta \; (\operatorname{rel} \{0, 1\})$。

$\alpha$ 的**道路同伦类**记作 $[\alpha]$，即 $\{\, \beta : \beta \simeq_{p} \alpha \,\}$。
闭道路的道路同伦类也叫**同伦类**（基于 $x_{0}$）。

> 续见 [nodes/def.path-homotopy.3.md](./def.path-homotopy.3.md)
