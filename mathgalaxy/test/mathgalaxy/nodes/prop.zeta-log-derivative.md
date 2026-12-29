# ζ 的对数分支与 von Mangoldt 级数　`prop.zeta-log-derivative`
ζ 的对数分支与 von Mangoldt 级数
layer 46 · 命题 · 数论函数与素数分布 · 数论+数学分析
[在星图里打开](../#n=prop.zeta-log-derivative)　·　[节点索引](../index.md)

当 $\operatorname{Re}s>1$ 时，$\zeta(s)$ 非零，且有在实半轴 $s>1$ 上取实值的全纯对数
$$H(s)=\sum_p\sum_{k\ge1}\frac{p^{-ks}}k,\qquad e^{H(s)}=\zeta(s).$$
其导数给出
$$-\frac{\zeta'(s)}{\zeta(s)}=\sum_{n\ge2}\frac{\Lambda(n)}{n^s}.$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.zeta-no-zeros-line1`](../nodes/thm.zeta-no-zeros-line1.md) ζ 在 Re s=1 上无零点
- ⇒ [`thm.prime-number-theorem`](../nodes/thm.prime-number-theorem.md) 素数定理

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.zeta-log-derivative.2.md)

refs: NIST DLMF (27.4.12), https://dlmf.nist.gov/27.4.E12

引用：`prop.zeta-log-derivative`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
