# 相对体积退化时微分可失效　`ex.shrinking-without-volume-bound`
仅收缩而无统一体积下界的反例
layer 33 · 例 · 微分定理 · 实变函数+数学分析
[在星图里打开](../#n=ex.shrinking-without-volume-bound)　·　[节点索引](../index.md)

所属主题 · [可缩族](./def.shrinks-nicely.md)

在实轴上令 $r_k=2^{-k}$、$I_k=(r_k/2,r_k/2+r_k^2/8)$（$k\ge1$），并令 $f=\mathbf1_{\bigcup_k I_k}$。取中心 $x=0$。当 $r_{k+1}<r\le r_k$ 时取 $E_r=I_{k+1}$；对 $r>r_1$ 取 $E_r=B(0,r)$。则 $f$ 局部可积，$0$ 是它的 Lebesgue 点，而且 $E_r\subseteq B(0,r)$、$m(E_r)>0$，但

$$\lim_{r\downarrow0}\frac{m(E_r)}{m(B(0,r))}=0,\qquad\lim_{r\downarrow0}\frac{1}{m(E_r)}\int_{E_r}f\,dm=1\ne f(0).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./ex.shrinking-without-volume-bound.2.md)

refs: G. B. Folland, Real Analysis, 2nd ed., §3.4, Theorem 3.21 and definition before it, p. 98 (condition under discussion; counterexample independently constructed)

> 说明见 `notes/ex.shrinking-without-volume-bound.md`

引用：`ex.shrinking-without-volume-bound`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
