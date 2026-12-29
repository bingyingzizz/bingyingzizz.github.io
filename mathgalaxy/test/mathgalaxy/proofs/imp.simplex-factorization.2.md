# 按像集分解，再逐次合并相邻点与删去空位
`imp.simplex-factorization` · 推出 · strong 边 · 根 `../`

`def.simplex-category` 单纯形范畴 + `def.bijection` 单射 / 满射 / 双射 → `prop.simplex-factorization` 保序映射的满射–单射分解

**满射部分。** 对 $m-r$ 归纳。若 $m=r$，则 $p$ 是有限线序集到自身的保序双射，只能是恒等映射。若 $m>r$，则 $p$ 不单。取 $x<x'$ 使 $p(x)=p(x')$，由保序性 $p(x)=p(x+1)$，记 $i=x$。于是 $p$ 在 $i,i+1$ 处取值相同，可写成 $p=p_1\sigma^i$，其中 $p_1=p\delta^{i+1}:[m-1]\to[r]$ 仍是保序满射。由归纳假设，$p_1$ 是 $m-1-r$ 个退化映射的复合。

**单射部分。** 对 $n-r$ 归纳。若 $n=r$，则 $h$ 是恒等映射。若 $n>r$，取不在 $h$ 的像中的 $i$。面映射 $\delta^i:[n-1]\to[n]$ 是到 $[n]\setminus\{i\}$ 的保序双射，故有唯一的保序单射 $h_1:[r]\to[n-1]$ 使 $h=\delta^ih_1$。由归纳假设，$h_1$ 是 $n-1-r$ 个面映射的复合。∎
