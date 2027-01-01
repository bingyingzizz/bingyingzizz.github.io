# 奇异上同调　`def.singular-cohomology`　·　说明
根 `../`

一个上链在各奇异单形上可任取值，无有限支撑或连续性要求；只有链本身是有限形式和。奇异上同调取链的 Hom 对偶之后再取上同调，并不在任意系数下一般等于同调群的 Hom。这里是非约化绝对理论；相对上链须改为 $\operatorname{Hom}(S_\bullet(X)/S_\bullet(B),A)$（$B\subseteq X$），约化上链使用增广链复形。光滑流形上的实系数版本可与 `def.de-rham-complex` 比较，见 `thm.de-rham`。

**一般上同调的特例。** 在阿贝尔群范畴中，取上链复形 $K^k=C^k_{\mathrm{sing}}(X;A)$，微分取上述上边缘算子，则按 `def.cohomology` 定义的 $H^k(K)$ 正是这里的奇异上同调群。此关系不表示先取奇异同调、再对同调群取 Hom。
