# 先检测共同根，再用 Bézout 等式回到底域
`imp.mg4h1-multiple-root-gcd` · 推出 · strong 边 · 根 `../`

`prop.polynomial-bezout` 多项式的 Bézout 等式 + `thm.factor-theorem` 因式定理与根 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.formal-derivative` 形式导数 → `thm.multiple-root-gcd` 重根的最大公因式判据

在分裂域 $L$ 中，对任一根 $a$，由因式定理写 $f=(X-a)h$。形式导数满足 $(Xh)'=h+Xh'$，因为对每一项 $b_iX^i$，两侧相应的系数都是 $(i+1)b_i$。故 $f'=h+(X-a)h'$，于是 $f'(a)=h(a)$。再用因式定理，$f'(a)=0$ 恰好意味着 $(X-a)^2\mid f$。

若 $f,f'$ 在 $F[X]$ 中互素，由多项式的 Bézout 等式，存在 $u,v$ 使 $uf+vf'=1$。在 $L$ 中代入任何共同根都会得到 $0=1$。

> 续见 proofs/imp.mg4h1-multiple-root-gcd.2.md
