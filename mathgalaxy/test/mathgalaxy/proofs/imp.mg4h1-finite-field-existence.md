# 证明全部根构成一个域
`imp.mg4h1-finite-field-existence` · 推出 · strong 边 · 根 `../`

`prop.zmodn-field` 剩余类环的域判据 + `thm.splitting-field-exists` 分裂域的存在性 + `def.formal-derivative` 形式导数 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.frobenius-endomorphism` Frobenius 同态 → `thm.finite-field-existence` 有限域的存在性

记 $q=p^n$。由剩余类环的域判据，模素数 $p$ 的剩余类构成域 $\mathbb F_p$。由分裂域存在性，在 $\mathbb F_p$ 上取 $X^q-X$ 的分裂域 $L$。由于 $p$ 整除 $q$，在这个域中 $q$ 个一相加为零。因此形式导数为 $(X^q-X)'=qX^{q-1}-1=-1$，与原多项式互素，由重根判据可知没有重根，故多项式在 $L$ 中有 $q$ 个不同的根。

> 续见 proofs/imp.mg4h1-finite-field-existence.2.md
