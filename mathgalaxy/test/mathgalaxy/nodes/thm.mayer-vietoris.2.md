# Mayer–Vietoris 正合列（de Rham）　`thm.mayer-vietoris`　·　续页（第 2 页）
[在星图里打开](../#n=thm.mayer-vietoris)　·　第 1 页 [nodes/thm.mayer-vietoris.md](./thm.mayer-vietoris.md)

## 陈述（续）
一个闭形式在两块开集上都恰当，在整个流形上还会恰当吗？对正次数的闭形式 $\omega$，若 $\omega|_U=\mathrm d\alpha_U$、$\omega|_V=\mathrm d\alpha_V$，则交集上的差 $\alpha_U-\alpha_V$ 是闭的。下面的连接同态恰把这个差的类送到 $[\omega]$。

设 $M$ 是光滑流形，$U, V \subseteq M$ 是开集且 $M = U \cup V$。则 de Rham 上同调有如下**长正合列**

$$\cdots \to H^{k}_{\mathrm{dR}}(M) \to H^{k}_{\mathrm{dR}}(U) \oplus H^{k}_{\mathrm{dR}}(V) \to H^{k}_{\mathrm{dR}}(U \cap V) \xrightarrow{\ \delta\ } H^{k+1}_{\mathrm{dR}}(M) \to \cdots$$
第一个箭头把同一个类分别限制到两块开集上。从直和到交集上同调的箭头由下式诱导： $(\omega_{U},\omega_{V}) \mapsto \omega_{U}\big|_{U \cap V} - \omega_{V}\big|_{U \cap V}$，$\delta$ 叫**连接同态**。

> 续见 [nodes/thm.mayer-vietoris.3.md](./thm.mayer-vietoris.3.md)
