# 对偶基　`def.dual-basis`
对偶基
layer 12 · 定义 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=def.dual-basis)　·　[节点索引](../index.md)

相关性质与结果 · [对偶基展开与对偶空间的维数](./prop.dual-basis-expansion.md)

设 $\mathcal B=(v_1,\ldots,v_n)$ 是 $V$ 的有限有序基。令 $v_i^{\ast}(\sum_j c_jv_j)=c_i$，即 $v_i^{\ast}(v_j)=\delta_{ij}$。这里两个指标相同时 $\delta_{ij}=1$，否则为零。称对偶空间中的这组坐标泛函 $\mathcal B^{\ast}=(v_1^{\ast},\ldots,v_n^{\ast})$ 为**对偶基**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.dual-basis.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.dual-basis.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 3.112–3.116

## 说明
坐标随基而变。例如把 $v_1$ 换成 $av_1$，其中 $a\ne0$，第一坐标泛函就变为 $a^{-1}v_1^{\ast}$。

引用：`def.dual-basis`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
