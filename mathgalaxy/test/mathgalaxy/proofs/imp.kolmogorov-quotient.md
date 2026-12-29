# 每个开集都由整个等价类组成
`imp.kolmogorov-quotient` · 推出 · strong 边 · 根 `../`

`def.t0-space` T0 空间 + `prop.quotient-continuity` 商拓扑的开集与映射判据 → `prop.kolmogorov-quotient` Kolmogorov 商的泛性质

记商映射为 $q$。若开集含某点，也含与它开邻域族相同的每个点，故任何开集都饱和。由 `prop.quotient-continuity`，开集在 $q$ 下的像开。

**商满足 $T_0$。** 两个不同的类有代表点 $x,y$，它们的开邻域族不同，故有开集 $U$ 恰含其中一点。$U$ 饱和，所以开集 $q(U)$ 恰含 $q(x),q(y)$ 之一。

**泛性质。** 设 $f:X\to Z$ 连续且 $Z$ 满足 $T_0$。若同类的 $x,y$ 满足 $f(x)\ne f(y)$，取 $Z$ 的开集恰含这两个像之一，它的原像是恰含 $x,y$ 之一的开集，矛盾。故 $f$ 在每个类上取常值，$g(q(x))=f(x)$ 定义了唯一满足 $gq=f$ 的映射 $g$。由 `prop.quotient-continuity`，$g$ 连续。
