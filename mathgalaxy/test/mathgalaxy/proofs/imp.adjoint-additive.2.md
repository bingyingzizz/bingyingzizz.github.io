# 由伴随保极限与余极限
`imp.adjoint-additive` · 推出 · strong 边 · 根 `../`

`def.adjoint` 伴随函子 + `def.additive-functor` 加法函子 + `def.additive-category` 加法范畴 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.additive-iff-preserves-biproduct` 加法函子的刻画 + `prop.adjunction-triangles` 单位、余单位与三角等式 → `prop.adjoint-additive` 伴随函子都加法

记伴随的单位为 $\eta:1_{\mathcal C}\to GF$。对 $f:FM\to N$，伴随双射的公式是 $\Phi_{M,N}(f)=G(f)\circ\eta_M$。给定 $f,g:FM\to N$，由 $G$ 的加法性和复合的双线性，
$$\Phi_{M,N}(f+g)=(G(f)+G(g))\circ\eta_M=\Phi_{M,N}(f)+\Phi_{M,N}(g).$$
因此原来对 $M$ 反变、对 $N$ 协变的自然双射是阿贝尔群的自然同构。
