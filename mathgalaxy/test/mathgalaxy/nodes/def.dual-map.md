# 对偶映射　`def.dual-map`
对偶映射 $T^{\ast}$
layer 11 · 定义 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=def.dual-map)　·　[节点索引](../index.md)

相关性质与结果 · [对偶映射的线性与反变性](./prop.dual-map-laws.md) · [对偶映射的矩阵是转置矩阵](./prop.dual-map-transpose.md) · [对偶映射的像与秩](./prop.dual-rank.md)

线性映射 $T:V\to W$ 的**对偶映射**又称转置映射，定义为
$$T^{\ast}:W^{\ast}\to V^{\ast},\qquad (T^{\ast}\varphi)(v)=\varphi(Tv).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.dual-map.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.dual-map.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 3.118

## 说明
对偶映射的线性与复合规律见 `prop.dual-map-laws`。先用 $T$ 将向量送到 $W$，再用 $W$ 上的泛函测量它。因此泛函被拉回到 $V$。复数域上的代数对偶不涉及共轭，应与内积空间中的伴随算子区分。

引用：`def.dual-map`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
