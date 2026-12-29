# 把锥短正合列的连接同态识别为原映射诱导的态射
`imp.cohomology-cohomological-functor` · 推出 · strong 边 · 根 `../`

`prop.cohomology-on-homotopy` 上同调的加法性 + `def.cohomological-functor` 上同调函子 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `thm.long-exact` 长正合列 + `prop.cohomological-functor-sequence` 三角的长正合列 → `cor.cohomology-cohomological-functor` 导出三角的上同调长列

**识别连接同态。** 记闭链的含入为 $j_X:Z^n(X)\to X^n$、$j_Y:Z^n(Y)\to Y^n$，商态射为 $q_X:Z^n(X)\to H^n(X)$、$q_Y:Z^n(Y)\to H^n(Y)$。取 $T=Z^n(X)$，$t=1_T$，$\ell=(j_X,0):T\to X^n\oplus Y^{n-1}=M(u)^{n-1}$，$k=Z^n(u):T\to Z^n(Y)$。则 $\pi\ell=j_X=j_Xt$。又由 `def.mapping-cone` 的微分，
$$d\ell=(-d_Xj_X,\ u^nj_X)=(0,\ j_YZ^n(u))=\iota j_Yk.$$
所以定理中的两个条件成立，$\delta q_X=q_YZ^n(u)=H^n(u)q_X$。因 $q_X$ 满，$\delta=H^n(u)$。代入上述正合段即得所求。

> 续见 proofs/imp.cohomology-cohomological-functor.4.md
