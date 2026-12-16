package chap02;

public class PriceCalculation {

	public static void main(String[] args) {
		String productName="りんご";
		int unitPrice=155;
		int quantity=2;
		double weight=0.4;
		
		int totalAmount=unitPrice*quantity;
		
		int taxIncludedPrice=totalAmount*110/100;
		
		double totalWeight=weight*quantity;
		
		System.out.println("商品名"+productName);
		System.out.println("合計金額"+totalAmount+"円");
		System.out.println("税込金額"+taxIncludedPrice+"円");
		System.out.println("合計の重さ"+totalWeight+"kg");
		
	}

}
