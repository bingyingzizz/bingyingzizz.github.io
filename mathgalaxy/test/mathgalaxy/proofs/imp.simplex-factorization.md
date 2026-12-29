# 按像集分解，再逐次合并相邻点与删去空位
`imp.simplex-factorization` · 推出 · strong 边 · 根 `../`

`def.simplex-category` 单纯形范畴 + `def.bijection` 单射 / 满射 / 双射 → `prop.simplex-factorization` 保序映射的满射–单射分解

**存在。** 将 $f$ 的像按大小列为 $y_0<y_1<\cdots<y_r$。令 $h(j)=y_j$，并令 $p(x)$ 为满足 $f(x)=y_j$ 的唯一 $j$。$h$ 是保序单射。由 $f$ 保序，$x\le x'$ 时 $y_{p(x)}\le y_{p(x')}$，故 $p(x)\le p(x')$。每个 $y_j$ 都在像中，所以 $p$ 满，且 $f=hp$。

**唯一。** 若 $f=h'p'$ 是另一个这样的分解，中间对象为 $[r']$，则由 $p'$ 满，$h'$ 的像等于 $f$ 的像。保序单射严格递增，它依次取到像中的元素，故 $r'=r$ 且 $h'=h$。再由 $h$ 单，$hp'=hp$ 给出 $p'=p$。

> 续见 proofs/imp.simplex-factorization.2.md
