# 在映射锥中逐行或逐列消元
`imp.bicomplex-total-comparison` · 推出 · strong 边 · 根 `../`

`prop.quasi-iso-cone-acyclic` 拟同构的锥判据 + `def.bicomplex` 双复形 + `def.mapping-cone` 映射锥 → `lem.bicomplex-total-comparison` 第一象限双复形的比较

**逐列比较。** 在 $\operatorname{Tot}f$ 的锥中按原列号 $p$ 分组，竖直次数 $q$ 的一组为 $B^{p,q+1}\oplus C^{p,q}$。保持列号不变的微分为
$$(b,c)\longmapsto\bigl(-(-1)^p d_B b,\ f(b)+(-1)^p d_C c\bigr).$$
把第一分量的坐标改为 $(-1)^p b$，该微分就变为通常的第 $p$ 列映射锥微分乘以 $(-1)^p$。这个整体符号不改变核和像。逐列拟同构说明各个这样的复形无环。对总闭元从最小的 $p$ 开始，该列分量竖直闭，故可减去竖直原像的总微分消掉它。其余项只会向右移动。因 $q\ge-1$，固定总次数 $n$ 时 $p\le n+1$，消元必终止。
