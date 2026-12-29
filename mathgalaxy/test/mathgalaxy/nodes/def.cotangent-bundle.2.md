# 余切丛　`def.cotangent-bundle`　·　续页（第 2 页）
[在星图里打开](../#n=def.cotangent-bundle)　·　第 1 页 [nodes/def.cotangent-bundle.md](./def.cotangent-bundle.md)

## 陈述（续）
**在做什么**：切空间装的是「往哪走」，余切空间装的是「怎么量」。把每点的对偶空间摞起来，就得到 1-形式的住处 —— 光滑 1-形式就是这个丛的光滑截面。

设 $M$ 是 $n$ 维光滑流形。点 $p$ 处的**余切空间**是对偶空间
$$T_{p}^{\ast}M := (T_{p}M)^{\ast} = \operatorname{Hom}_{\mathbb{R}}\bigl(T_{p}M,\mathbb{R}\bigr),$$
它的元素叫**余切向量**，也叫 $p$ 处的 **1-形式**（或 Pfaff 形式）。**余切丛**把它们按底点摞起来：
$$T^{\ast}M := \bigsqcup_{p\in M}T_{p}^{\ast}M,$$
投影 $\pi : T^{\ast}M\to M$ 把 $\alpha\in T_{p}^{\ast}M$ 送到 $\pi(\alpha) := p$。

> 续见 [nodes/def.cotangent-bundle.3.md](./def.cotangent-bundle.3.md)
