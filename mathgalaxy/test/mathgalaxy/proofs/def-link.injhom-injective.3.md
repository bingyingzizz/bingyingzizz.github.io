# 用内射性证明下有界、逐项内射的零调上链复形可缩
`def-link.injhom-injective` · 推出 · strong 边 · 根 `../`

`prop.injective-criterion` 内射对象的判据 + `def.homotopy` 同伦 + `prop.cohomology-on-homotopy` 上同调的加法性 + `prop.quasi-iso-precompose-injective` 内射目标的预合成双射 + `def.quasi-iso` 拟同构 + `def.acyclic-complex` 零调复形 + `prop.split-exact-biproduct` 分裂引理 + `prop.cycle-boundary-sequences` 闭链与边缘的短正合列 → `prop.injective-complex-homotopy` 内射复形：零调、拟同构与同伦

由 `prop.split-exact-biproduct` 选择相容的分裂 $q_n:I^n\to Z^n$、$s_n:Z^{n+1}\to I^n$，满足 $q_nj_n=p_ns_n=1$ 及 $j_nq_n+s_np_n=1$。令 $h^n=s_{n-1}q_n$，利用 $d^n=j_{n+1}p_n$ 得 $dh+hd=1$。逆向由`prop.cohomology-on-homotopy`，各次上同调的恒等态射等于零，故上同调对象为零。

> 续见 proofs/def-link.injhom-injective.4.md
