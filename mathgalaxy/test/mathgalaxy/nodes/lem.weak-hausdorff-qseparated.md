# 弱 Hausdorff 空间的凝聚态化拟分离　`lem.weak-hausdorff-qseparated`
弱 Hausdorff 空间给出拟分离的凝聚态集
layer 36 · 引理 · 凝聚态集 · 凝聚态数学
[在星图里打开](../#n=lem.weak-hausdorff-qseparated)　·　[节点索引](../index.md)

设 $X$ 是弱 Hausdorff 空间。则：

1. 对紧 Hausdorff 空间 $S_1,S_2$ 与连续映射 $f_i:S_i\to X$，纤维积 $S_1\times_XS_2$ 是紧 Hausdorff 空间；
2. 凝聚态集 $\underline{X}$ 是**拟分离**的：对任意两个拟紧凝聚态集 $A,B$ 与态射 $A,B\to\underline{X}$，纤维积 $A\times_{\underline{X}}B$ 拟紧。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.weak-hausdorff-qseparated.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./lem.weak-hausdorff-qseparated.5.md)

refs: Le Stum, Lemma 4.2.9, p. 96

## 说明
关键是两个映像的并仍为紧 Hausdorff 空间，见 `prop.weak-hausdorff-basic`。在该并中取闭对角线的逆像，便得到第一条的纤维积。

引用：`lem.weak-hausdorff-qseparated`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
