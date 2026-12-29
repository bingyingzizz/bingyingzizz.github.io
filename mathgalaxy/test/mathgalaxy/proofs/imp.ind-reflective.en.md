# imp.ind-reflective · implication · draft translation

def.ind-object + prop.ind-composition + def.reflective-subcategory + def.limit + def.adjoint ⇒ prop.ind-reflective

Evaluating a formal colimit in the original category

**Embedding.** Let $i:\mathcal C\to\operatorname{Ind}(\mathcal C)$ send $X$ to the diagram indexed by the terminal category $\mathbf 1$. When both index categories are $\mathbf 1$, the formula in `def.ind-object` gives
$$\operatorname{Hom}_{\operatorname{Ind}(\mathcal C)}(iX,iX')=\operatorname{Hom}_{\mathcal C}(X,X').$$
By `prop.ind-composition`, composition and identities in the Ind-category are those in $\mathcal C$. Thus $i$ is fully faithful and injective on objects, identifying $\mathcal C$ with a full subcategory.

> continued in proofs/imp.ind-reflective.en.2.md
