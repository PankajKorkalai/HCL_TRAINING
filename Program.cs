using System;

namespace HelloWorld
{
    public interface RBI
    {
        void calculateInterest();
    }

    public abstract class BankAccount
    {
        int cust_id;
        string cust_name;
        string city;
        string account_no;
        protected double Balance;

        public void inputCustData()
        {
            Console.Write("Enter customer ID: ");
            cust_id = Convert.ToInt32(Console.ReadLine());

            Console.Write("Enter your name: ");
            cust_name = Console.ReadLine();

            Console.Write("Enter your city: ");
            city = Console.ReadLine();

            Console.Write("Enter account number: ");
            account_no = Console.ReadLine();
        }

        public void showCustData()
        {
            Console.WriteLine("\n--- Customer Details ---");
            Console.WriteLine($"Customer ID: {cust_id}");
            Console.WriteLine($"Customer Name: {cust_name}");
            Console.WriteLine($"City: {city}");
            Console.WriteLine($"Account Number: {account_no}");
            Console.WriteLine($"Balance: {Balance}");
        }

        public abstract void deposite();
        public abstract void withdraw();
    }

    public class SavingsAccount : BankAccount, RBI
    {
        private const double MinBalance = 500;
        private const double InterestRate = 0.04;

        public override void deposite()
        {
            Console.Write("Enter deposit amount: ");
            double amt = Convert.ToDouble(Console.ReadLine());

            if (amt > 0)
            {
                Balance += amt;
                Console.WriteLine($"New Balance: {Balance}");
            }
            else
            {
                Console.WriteLine("Invalid deposit amount.");
            }
        }

        public override void withdraw()
        {
            Console.Write("Enter withdrawal amount: ");
            double amt = Convert.ToDouble(Console.ReadLine());

            if (amt <= 0)
            {
                Console.WriteLine("Invalid withdrawal amount.");
            }
            else if (Balance - amt < MinBalance)
            {
                Console.WriteLine("Minimum balance of 500 is required.");
            }
            else
            {
                Balance -= amt;
                Console.WriteLine($"Remaining Balance: {Balance}");
            }
        }

        public void calculateInterest()
        {
            double interest = Balance * InterestRate;
            Balance += interest;

            Console.WriteLine($"4% Interest: {interest}");
            Console.WriteLine($"New Balance: {Balance}");
        }
    }

    public class CurrentAccount : BankAccount, RBI
    {
        private const double OverdraftLimit = 1000;
        private const double InterestRate = 0.02;

        public override void deposite()
        {
            Console.Write("Enter deposit amount: ");
            double amt = Convert.ToDouble(Console.ReadLine());

            if (amt > 0)
            {
                Balance += amt;
                Console.WriteLine($"New Balance: {Balance}");
            }
            else
            {
                Console.WriteLine("Invalid deposit amount.");
            }
        }

        public override void withdraw()
        {
            Console.Write("Enter withdrawal amount: ");
            double amt = Convert.ToDouble(Console.ReadLine());

            if (amt <= 0)
            {
                Console.WriteLine("Invalid withdrawal amount.");
            }
            else if (amt > Balance + OverdraftLimit)
            {
                Console.WriteLine("Overdraft limit exceeded.");
            }
            else
            {
                Balance -= amt;
                Console.WriteLine($"Remaining Balance: {Balance}");
            }
        }

        public void calculateInterest()
        {
            double interest = Math.Max(Balance, 0) * InterestRate;
            Balance += interest;

            Console.WriteLine($"2% Interest: {interest}");
            Console.WriteLine($"New Balance: {Balance}");
        }
    }

    public class Program
    {
        public static void Main(string[] args)
        {
            Console.WriteLine("1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.Write("Select Account Type: ");

            string accType = Console.ReadLine();

            BankAccount account;

            if (accType == "1")
            {
                account = new SavingsAccount();
            }
            else if (accType == "2")
            {
                account = new CurrentAccount();
            }
            else
            {
                Console.WriteLine("Invalid account type.");
                return;
            }

            while (true)
            {
                Console.WriteLine("\n===== Bank Management System =====");
                Console.WriteLine("1. Input Customer Data");
                Console.WriteLine("2. Show Customer Data");
                Console.WriteLine("3. Deposit");
                Console.WriteLine("4. Withdraw");
                Console.WriteLine("5. Calculate Interest");
                Console.WriteLine("0. Exit");

                Console.Write("Enter your choice: ");

                string input = Console.ReadLine();

                if (input == null)
                    break;

                if (!int.TryParse(input, out int choice))
                {
                    Console.WriteLine("Invalid input.");
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        account.inputCustData();
                        break;

                    case 2:
                        account.showCustData();
                        break;

                    case 3:
                        account.deposite();
                        break;

                    case 4:
                        account.withdraw();
                        break;

                    case 5:
                        ((RBI)account).calculateInterest();
                        break;

                    case 0:
                        Console.WriteLine("Exiting program...");
                        return;

                    default:
                        Console.WriteLine("Invalid choice.");
                        break;
                }
            }
        }
    }
}