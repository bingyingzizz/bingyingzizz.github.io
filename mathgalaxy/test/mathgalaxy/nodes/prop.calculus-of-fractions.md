# 分式演算下的局部化　`prop.calculus-of-fractions`
右分式演算 $\implies$ 局部化好算
layer 9 · 命题 · 范畴与图 · 范畴论
[在星图里打开](../#n=prop.calculus-of-fractions)　·　[节点索引](../index.md)

设 $\mathcal C$ 是小范畴，态射族 $W$ 容许右分式演算（见 `def.right-calculus-of-fractions`）。则局部化 $\mathrm{ho}(\mathcal{C})=\mathcal{C}[W^{-1}]$ 可以这样具体算出来：对象不变，$\operatorname{Hom}_{\mathrm{ho}}(X, Y)$ 是形如 $X \xleftarrow{\;s\;} X' \xrightarrow{\;f\;} Y$（$s \in W$）的**分式** $f s^{-1}$ 的等价类；$(s,f)\sim(t,g)$ 指存在 $a : C\to X'$、$b:C\to X''$（$X''$ 是第二个分式的顶点）使 $s a = t b\in W$ 且 $f a = g b$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.calculus-of-fractions.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.calculus-of-fractions.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Definition 1.4.13 and Proposition 1.4.14, p. 31

> 说明见 `notes/prop.calculus-of-fractions.md`

引用：`prop.calculus-of-fractions`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
