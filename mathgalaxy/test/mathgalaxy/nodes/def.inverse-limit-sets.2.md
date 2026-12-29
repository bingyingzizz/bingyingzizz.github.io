# 集合的有向逆向极限　`def.inverse-limit-sets`　·　续页（第 2 页）
[在星图里打开](../#n=def.inverse-limit-sets)　·　第 1 页 [nodes/def.inverse-limit-sets.md](./def.inverse-limit-sets.md)

## 陈述（续）
设 $I$ 是非空有向偏序集。以 $I$ 为指标的集合**逆向系统** $(X_i,f_{ij})$ 由集合 $X_i$ 与转移映射 $f_{ij}:X_j\to X_i$（$i\le j$）组成，要求 $f_{ii}=1_{X_i}$，且 $i\le j\le k$ 时 $f_{ij}f_{jk}=f_{ik}$。它的**逆向极限**（也称**逆极限**）是全体相容族的集合
$$\varprojlim_{i\in I}X_i=\Bigl\{(x_i)_i\in\prod_{i\in I}X_i:f_{ij}(x_j)=x_i\ (i\le j)\Bigr\},$$
连同各投影 $p_i:\varprojlim_{i\in I}X_i\to X_i$。对任意一族满足 $f_{ij}g_j=g_i$ 的映射 $g_i:Y\to X_i$，存在唯一映射 $g:Y\to\varprojlim_{i\in I}X_i$，使每个 $i$ 都有 $p_ig=g_i$。

> 续见 [nodes/def.inverse-limit-sets.3.md](./def.inverse-limit-sets.3.md)
