# Frobenius 把一组基映成像域的一组基，比较维数
`imp.perfect-field-finite-extension` · 推出 · strong 边 · 根 `../`

`prop.frobenius-endomorphism` Frobenius 同态 + `thm.steinitz` Steinitz 交换引理 + `prop.perfect-positive-char-criterion` 正特征完全域的 Frobenius 判据 → `prop.perfect-field-finite-extension` 正特征完全域的有限扩张仍是完全域

记 $\sigma(x)=x^p$。由 `prop.perfect-positive-char-criterion`，此映射在 $F$ 上满射。扩域 $E$ 也有特征 $p$，故由 `prop.frobenius-endomorphism`，它是 $E$ 上的单射环同态。取 $E/F$ 的基 $v_1,\ldots,v_n$。若 $\sum_i d_i\sigma(v_i)=0$，其中 $d_i\in F$，写 $d_i=\sigma(c_i)$，$c_i\in F$。则 $\sigma(\sum_i c_iv_i)=0$，故各 $c_i=0$，从而各 $d_i=0$。由 `thm.steinitz`，这 $n$ 个线性无关的像可替换原基的全部向量并仍张成 $E$。像域包含 $F$ 和这些向量，故为 $E$。再对 $E$ 应用同一

> 续见 proofs/imp.perfect-field-finite-extension.2.md
