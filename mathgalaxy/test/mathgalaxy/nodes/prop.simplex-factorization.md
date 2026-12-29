# 保序映射的满射–单射分解　`prop.simplex-factorization`
保序映射唯一分解为退化与面的复合
layer 9 · 命题 · 图与极限 · 范畴论
[在星图里打开](../#n=prop.simplex-factorization)　·　[节点索引](../index.md)

所属主题 · [单纯形范畴](./def.simplex-category.md)

设 $f:[m]\to[n]$ 是单纯形范畴 $\Delta$ 中的态射。存在唯一的 $r\ge0$、保序满射 $p:[m]\to[r]$ 与保序单射 $h:[r]\to[n]$，使 $f=hp$。

其中 $p$ 是 $m-r$ 个退化映射的复合，$h$ 是 $n-r$ 个面映射的复合，零个映射的复合约定为恒等映射。因此面映射与退化映射生成 $\Delta$ 的全部态射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.simplex-factorization.2.md)

refs: The Stacks Project, Lemma 14.2.2 (Tag 0166) (generation by face and degeneracy maps; unique image factorization proved here)

## 说明
例如 $f:[2]\to[2]$ 依次取值 $0,0,2$。它的像有两个元素，故 $r=1$。先用 $\sigma^0$ 将 $0,1$ 送到同一点，再用 $\delta^1$ 跳过 $1$，得到 $f=\delta^1\sigma^0$。

引用：`prop.simplex-factorization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
