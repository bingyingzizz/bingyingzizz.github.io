# 自由紧 Hausdorff 空间上层的判据　`prop.fchaus-sheaf`
自由紧 Hausdorff 空间上的层 $\iff$ 保有限积
layer 33 · 命题 · 凝聚态集 · 凝聚态数学
[在星图里打开](../#n=prop.fchaus-sheaf)　·　[节点索引](../index.md)

所属主题 · [凝聚态集](./def.condensed-set.md)

给 $\mathbf{FCHaus}$ 配上 `prop.fchaus-pretopology` 中的有限不交分解覆盖。设 $X$ 是 $\mathbf{FCHaus}$ 上的集合预层。则 $X$ 是层 $\iff$ 它把**有限余积送到有限积**，即对任意有限族，典范映射 $X(\coprod_i F_i)\to\prod_i X(F_i)$ 是双射。空族也包括在内。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.fchaus-sheaf.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.fchaus-sheaf.3.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 4.2, p. 89

## 说明
这里的「保有限积」指函子 $X:\mathbf{FCHaus}^{\mathrm{op}}\to\mathbf{Set}$ 在反范畴上保有限积。特别地，$X(\emptyset)$ 必须是单点集。

引用：`prop.fchaus-sheaf`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
